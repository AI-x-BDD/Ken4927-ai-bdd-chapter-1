#!/usr/bin/env python3
"""檢查 Git 提交說明是否符合 Conventional Commits 1.0.0 的結構規則。"""

from __future__ import annotations

import argparse
import re
import sys
from pathlib import Path

HEADER_RE = re.compile(
    r"^(?P<type>[A-Za-z][A-Za-z0-9-]*)"
    r"(?:\((?P<scope>[^()\n]+)\))?"
    r"(?P<breaking>!)?"
    r": "
    r"(?P<description>\S.*)$"
)
FOOTER_RE = re.compile(
    r"^(?P<token>BREAKING CHANGE|[A-Za-z0-9-]+)(?P<sep>: | #)(?P<value>.*)$"
)
BREAKING_TOKENS = {"BREAKING CHANGE", "BREAKING-CHANGE"}


def parse_args() -> argparse.Namespace:
    parser = argparse.ArgumentParser(
        description="檢查提交說明是否符合 Conventional Commits 1.0.0 結構"
    )
    group = parser.add_mutually_exclusive_group(required=True)
    group.add_argument("--message", help="直接傳入完整提交說明")
    group.add_argument("--message-file", help="從檔案讀取完整提交說明")
    return parser.parse_args()


def load_message(args: argparse.Namespace) -> str:
    if args.message is not None:
        return args.message.replace("\r\n", "\n")
    return Path(args.message_file).read_text(encoding="utf-8").replace("\r\n", "\n")


def is_footer_line(line: str) -> bool:
    return FOOTER_RE.match(line) is not None


def check_message(message: str) -> list[str]:
    errors: list[str] = []
    text = message.strip("\n")
    if not text.strip():
        return ["提交說明是空的"]

    lines = text.split("\n")
    header = lines[0]
    match = HEADER_RE.match(header)
    if not match:
        errors.append(
            "第 1 條 / 第 5 條：第一行必須是 type[(scope)][!]: description，且冒號後要有空格與非空描述"
        )
        return errors

    commit_type = match.group("type")
    scope = match.group("scope")
    has_bang = bool(match.group("breaking"))
    description = match.group("description").strip()

    if scope is not None and not scope.strip():
        errors.append("第 4 條：scope 不可為空")
    if scope is not None and scope.strip() != scope:
        errors.append("第 4 條：scope 前後不應有多餘空白")

    if len(lines) == 1:
        if has_bang and not description:
            errors.append("第 13 條：使用 ! 時，description 應當說明重大變更")
        return errors

    if lines[1] != "":
        errors.append("第 6 條 / 第 8 條：description 之後若還有內容，必須先空一行")
        return errors

    rest = lines[2:]
    if not rest:
        return errors

    footer_start = None
    for index, line in enumerate(rest):
        if line == "":
            following = rest[index + 1 :]
            if following and all(
                (not item) or is_footer_line(item) or item.startswith((" ", "\t"))
                for item in following
            ) and any(is_footer_line(item) for item in following):
                footer_start = index + 1
                break

    if footer_start is None and rest and is_footer_line(rest[0]):
        footer_start = 0

    body_lines = rest if footer_start is None else rest[: max(footer_start - 1, 0)]
    footer_lines = [] if footer_start is None else rest[footer_start:]

    if footer_start == 0 and body_lines == []:
        # footer 直接接在 description 後的空行，符合「沒有 body、有 footer」
        pass
    elif footer_start is not None and footer_start > 0 and rest[footer_start - 1] != "":
        errors.append("第 8 條：footer 必須在 body 後空一行開始")

    breaking_footer = False
    current_token = None
    for line in footer_lines:
        if line == "":
            errors.append("footer 區塊中不應再插入空白行來分隔各個 footer")
            current_token = None
            continue
        if line.startswith((" ", "\t")):
            if current_token is None:
                errors.append("第 8 條：footer 換行延續前必須先有合法的 token 行")
            continue
        footer_match = FOOTER_RE.match(line)
        if not footer_match:
            errors.append(
                f"第 8 條 / 第 9 條：footer 格式不正確：{line}"
            )
            current_token = None
            continue
        token = footer_match.group("token")
        current_token = token
        if token.upper() in {item.upper() for item in BREAKING_TOKENS} or token == "BREAKING CHANGE":
            if token not in BREAKING_TOKENS:
                errors.append("第 12 條：BREAKING CHANGE 作為 footer token 時必須大寫")
            else:
                breaking_footer = True
                if not footer_match.group("value").strip():
                    errors.append("第 12 條：BREAKING CHANGE 後必須有說明")
        elif " " in token:
            errors.append("第 9 條：footer token 的空白必須改成 '-'，BREAKING CHANGE 除外")

    if has_bang and not description:
        errors.append("第 13 條：使用 ! 時，description 應當說明重大變更")

    lowered = "\n".join(lines).lower()
    if "breaking change:" in lowered or "breaking-change:" in lowered:
        if not breaking_footer and not has_bang:
            errors.append("第 11 條 / 第 12 條：重大變更必須用大寫 BREAKING CHANGE footer 或前綴 ! 標示")
        if "breaking change:" in lowered and "BREAKING CHANGE:" not in "\n".join(lines) and "BREAKING-CHANGE:" not in "\n".join(lines):
            errors.append("第 12 條 / 第 15 條：BREAKING CHANGE 必須大寫")

    _ = commit_type  # type 大小寫由規格允許，專案工具可再限制
    _ = body_lines
    return errors


def main() -> int:
    args = parse_args()
    try:
        message = load_message(args)
    except OSError as exc:
        print(f"無法讀取提交說明：{exc}", file=sys.stderr)
        return 2

    errors = check_message(message)
    if errors:
        print("不符合 Conventional Commits 1.0.0：")
        for error in errors:
            print(f"- {error}")
        return 1

    print("符合 Conventional Commits 1.0.0 結構規則。")
    return 0


if __name__ == "__main__":
    sys.exit(main())

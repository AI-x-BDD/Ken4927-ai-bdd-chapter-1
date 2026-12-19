const FLAG_CLASS = "h-3.5 w-5 shrink-0 border border-black";

function TaiwanFlag() {
  return (
    <svg className={FLAG_CLASS} viewBox="0 0 60 40" aria-hidden="true" focusable="false">
      <rect width="60" height="40" fill="#FE0000" />
      <rect width="30" height="20" fill="#000095" />
      <circle cx="15" cy="10" r="3.2" fill="#FFFFFF" />
      <g fill="#FFFFFF">
        <rect x="14.3" y="2.2" width="1.4" height="3.2" />
        <rect x="14.3" y="14.6" width="1.4" height="3.2" />
        <rect x="7.2" y="9.3" width="3.2" height="1.4" />
        <rect x="19.6" y="9.3" width="3.2" height="1.4" />
        <rect x="8.6" y="4.4" width="1.4" height="3.2" transform="rotate(-45 9.3 6)" />
        <rect x="20" y="12.4" width="1.4" height="3.2" transform="rotate(-45 20.7 14)" />
        <rect x="20" y="4.4" width="1.4" height="3.2" transform="rotate(45 20.7 6)" />
        <rect x="8.6" y="12.4" width="1.4" height="3.2" transform="rotate(45 9.3 14)" />
      </g>
    </svg>
  );
}

function UnitedStatesFlag() {
  return (
    <svg className={FLAG_CLASS} viewBox="0 0 60 40" aria-hidden="true" focusable="false">
      <rect width="60" height="40" fill="#FFFFFF" />
      <rect y="0" width="60" height="3.08" fill="#B22234" />
      <rect y="6.16" width="60" height="3.08" fill="#B22234" />
      <rect y="12.32" width="60" height="3.08" fill="#B22234" />
      <rect y="18.48" width="60" height="3.08" fill="#B22234" />
      <rect y="24.64" width="60" height="3.08" fill="#B22234" />
      <rect y="30.8" width="60" height="3.08" fill="#B22234" />
      <rect y="36.96" width="60" height="3.04" fill="#B22234" />
      <rect width="24" height="21.56" fill="#3C3B6E" />
      <g fill="#FFFFFF">
        <circle cx="4" cy="4" r="1.1" />
        <circle cx="10" cy="4" r="1.1" />
        <circle cx="16" cy="4" r="1.1" />
        <circle cx="22" cy="4" r="1.1" />
        <circle cx="7" cy="8" r="1.1" />
        <circle cx="13" cy="8" r="1.1" />
        <circle cx="19" cy="8" r="1.1" />
        <circle cx="4" cy="12" r="1.1" />
        <circle cx="10" cy="12" r="1.1" />
        <circle cx="16" cy="12" r="1.1" />
        <circle cx="22" cy="12" r="1.1" />
        <circle cx="7" cy="16" r="1.1" />
        <circle cx="13" cy="16" r="1.1" />
        <circle cx="19" cy="16" r="1.1" />
      </g>
    </svg>
  );
}

function JapanFlag() {
  return (
    <svg className={FLAG_CLASS} viewBox="0 0 60 40" aria-hidden="true" focusable="false">
      <rect width="60" height="40" fill="#FFFFFF" />
      <circle cx="30" cy="20" r="12" fill="#BC002D" />
    </svg>
  );
}

export function LocaleFlag({ locale }) {
  if (locale === "zh-Hant") {
    return <TaiwanFlag />;
  }
  if (locale === "en") {
    return <UnitedStatesFlag />;
  }
  if (locale === "ja") {
    return <JapanFlag />;
  }
  return null;
}

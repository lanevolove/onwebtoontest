// Footer — parchment surface, dense link columns with relaxed leading,
// micro-legal row (DESIGN-apple.md footer spec).
const COLUMNS: { heading: string; links: string[] }[] = [
  { heading: "둘러보기", links: ["배경", "소품", "브러시", "패키지", "무료배포"] },
  { heading: "장르", links: ["현대물", "로맨스판타지", "무협", "판타지", "SF"] },
  { heading: "고객지원", links: ["라이선스 정책", "자주 묻는 질문", "1:1 문의", "저작권 신고"] },
  { heading: "회사", links: ["소개", "판매자 입점", "공지사항", "이용약관"] },
];

export function Footer() {
  return (
    <footer className="bg-canvas-parchment px-lg py-[64px] text-ink-muted-80">
      <div className="mx-auto grid max-w-5xl grid-cols-2 gap-lg md:grid-cols-4">
        {COLUMNS.map((col) => (
          <div key={col.heading}>
            <h4 className="text-caption-strong text-ink">{col.heading}</h4>
            <ul className="mt-xs">
              {col.links.map((link) => (
                <li key={link}>
                  <a href="#" className="text-dense-link hover:text-ink">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="mx-auto mt-xl max-w-5xl border-t border-hairline pt-lg">
        <p className="text-fine-print text-ink-muted-48">
          © 2026 웹툰배경마켓. 프로 작가와 스튜디오를 위한 배경 에셋 마켓플레이스.
        </p>
      </div>
    </footer>
  );
}

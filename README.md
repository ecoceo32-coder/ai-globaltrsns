# 글로벌번역 AI통역서비스

국제행사 실시간 AI 통역 자막 서비스 소개 페이지 (정적 사이트, GitHub Pages).

- 라이브: https://ecoceo32-coder.github.io/ai-globaltrsns/
- 문의: 온라인 견적 https://www.globaltrans.co.kr/quote/form · 상담 신청 https://ecoceo32-coder.github.io/ai-globaltrsns/#consult · 이메일 info@globaltrans.co.kr
- 운영: 글로벌씨엔에스(글로벌번역) · 대표 정주필 · info@globaltrans.co.kr

> 사이트에는 전화번호를 표시하지 않습니다(2026-12-10 지시). 문의는 상담 신청 폼과 이메일로 받습니다.

## 구성

| 파일 | 설명 |
| --- | --- |
| `index.html` | 단일 페이지 (히어로·자막 예시 데모·3카드·68개 언어·행사 활용 3종·FAQ 4종·CTA·푸터) |
| `pricing.html` | 요금 안내 (충전식 이용 시간 요금표·포함 항목·행사 견적) |
| `terms.html` | 이용약관 (전문 10조) |
| `refund.html` | 환불 정책 |
| `privacy.html` | 개인정보처리방침 |
| `assets/theme.css` | 메인 시안 A 디자인 (클린 화이트 · 카드형, index.html 적용) |
| `assets/styles.css` | 하위 정책 페이지(pricing·terms·refund·privacy) 스타일 |
| `assets/main.js` | 자막 언어 전환(English/한국어/ไทย), 모바일 메뉴, 스크롤 등장, 상담 신청 폼 전송(Formspree) |
| `assets/logo.png` | Global CNS | 글로벌번역 | AI통역서비스 잠금 로고 (JSON-LD·공유용) |
| `assets/cns_badge_light.png` | Global CNS 심볼 (헤더·푸터 로고용, `downloads/globalcns_final_ci/cns_master_badge_transparent.png`에서 크롭) |
| `assets/og-image.png` | SNS 공유 이미지 (1200x630) |
| `robots.txt`, `sitemap.xml` | 검색엔진 수집용 (4개 정책 페이지 포함) |

## 커스텀 도메인 연결 시 (ai.globaltrans.co.kr)

DNS에 `ai` CNAME → `ecoceo32-coder.github.io` 를 추가하고, 저장소 루트에 다음 한 줄로 `CNAME` 파일을 만든 뒤 커밋합니다.

```
ai.globaltrans.co.kr
```

이어서 GitHub 저장소 Settings → Pages → Custom domain 에 `ai.globaltrans.co.kr` 을 입력하고 `Enforce HTTPS` 를 켭니다.
연결 후에는 `index.html` 의 canonical / og:url / og:image, `robots.txt` 의 Sitemap, `sitemap.xml` 의 loc 을 `https://ai.globaltrans.co.kr/` 기준으로 바꿉니다.

## 상담 신청 폼

`index.html`의 `#consult` 폼은 `assets/main.js`의 `FS_ENDPOINT` 값으로 전송됩니다. 현재 이 사이트 전용 Formspree 폼(`https://formspree.io/f/xdezapnl`, 폼 이름 '글로벌번역 AI통역서비스 상담')이 연결되어 AJAX POST로 접수되고, 값이 비어 있으면 같은 내용이 `info@globaltrans.co.kr` 메일로 열립니다. 알림 메일 제목은 `_subject` = `[글로벌번역 AI통역서비스] 상담 신청` 입니다. 접수 알림 수신 주소·계정 정보는 공개 문서에 적지 않고 사내에서 관리합니다.

## 배포 방식 (중요)

이 저장소는 GitHub App 권한상 `gh`로 Pages를 켜거나 저장소를 만들 수 없어(403), **`gh-pages` 브랜치를 푸시해 Pages를 자동 활성화**했습니다. 현재 Pages 소스 = `gh-pages` 브랜치(legacy). 따라서 수정할 때는 두 브랜치 모두에 푸시합니다.

```bash
git push origin main && git push origin main:gh-pages
```

저장소 Settings → Pages 에서 Source 를 `main` 으로 바꾸면 이후 `main` 푸시만으로 배포됩니다.

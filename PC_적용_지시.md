# 상세 v3 적용 (PC renewal-main, RC용)

전제: 사장님이 비교컷을 보고 "적용" 승인한 글이 있어야 함. 게임 등 무거운 작업 중이면 대기. OneDrive 건드리지 말 것. 다른 스레드의 미커밋 파일(ai-label.ts, ProductDetail.tsx, ProductCard.tsx, SearchBox.tsx, HomeLooks.tsx, look/[id]/page.tsx, style/page.tsx)은 건드리지 말고 커밋에서 빼기.

1. public.zip 풀어 public/products/detail/<slug>/ 에 덮어쓰기 (w1~w3, m1~m3, c1~cN.jpg). v2 파일(w1,w2,d1~d3)은 다른 이름이 겹치면 덮어쓰고, 안 쓰는 d*.jpg는 product_desc_backup 되돌리기용으로 남김.
2. 마이그레이션: drizzle/ 최신 번호 확인 후 다음 번호로 0089_detail_v3.sql 넣고 _journal.json 갱신(번호가 이미 있으면 바꿔서). reason 'detail-v3-2026-12-27'로 v2 블록 백업 뒤 UPDATE.
3. src/lib/desc-blocks.ts
   - wear.urls 1~3장 허용.
   - 새 블록 {t:'colors', items:[{name, url}] (2~8)}. url은 /products/detail/<slug>/c<n>.jpg 또는 /products/ghost/<slug>.jpg 허용.
   - details 항목 url은 m<n>.jpg도 허용.
4. src/components/DescBlocks.tsx (디자인_참고_v3.js 그대로 옮기기)
   - 맨 위: 작은 'SHEO', 큰 상품명, 소개(p), 디테일 제목 칩, 큰 대표 사진(갤러리 1번 누끼컷 /products/ghost/<slug>.jpg, 없으면 첫 색상 사진).
   - 입은 모습: 휴대폰 첫 장 전체 폭 + 아래 2칸, PC 3칸. 안내 문장 3장이면 "앞, 옆, 뒤에서 본 모습이에요.", 아니면 "입었을 때 모습이에요."
   - 색상: 입은 모습 바로 아래, 칸 수 = min(색 수,3)(휴대폰), PC 4칸, 사진 4:5 contain 흰 바탕+얇은 테두리, 아래 색 이름.
   - 디테일: 번호 동그라미+제목+설명, PC는 사진·글 좌우 번갈아. 문구 "가까이에서 본 모습이에요." ('잘라 보여 드려요' 같은 문구 쓰지 말 것). AI 문구는 넣지 않음.
   - 소재·정보 표 → 사이즈 표(구매 상자에 있어도 상세에서도 보여 줌) → 세탁·관리 → 배송.
5. 화질: next/image sizes를 실제 표시 폭에 맞추기. 입은 모습 첫 장 "(min-width:1024px) 900px, 100vw", 나머지 "(min-width:1024px) 450px, 50vw", 디테일 "(min-width:1024px) 560px, 100vw", 색상 "(min-width:1024px) 220px, 33vw", 대표 "(min-width:1024px) 560px, 100vw". quality 85. 첫 화면 아래 사진은 loading lazy 유지.
6. 시험: tsc·관련 테스트, 피팅 후보 보호(fit/photos.ts가 product_desc_backup 읽는 것) 깨지지 않는지. PC 1440·휴대폰 390 캡처(docs/teams/cx/shots/detail-v3/)로 디자인 검토.
7. renewal-main 커밋 → 04시 묶음. push는 정확히 `git push origin renewal-main:main` 한 줄만(보통 밤 묶음이 함).

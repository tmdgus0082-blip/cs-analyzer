# CS 상담 내역 분석기

쿠팡 CS 상담 내역을 Claude AI로 분석하는 웹앱입니다.

## 분석 항목
1. 이전 상담 OB실패 (전화 시도했으나 연결 안됨)
2. 문자 발송 여부
3. 재인입 사유가 동일 문의인지
4. 문자 미확인 재인입 여부
5. 기타 특이사항

## 배포 (Vercel)

1. 이 저장소를 Fork하거나 Clone합니다
2. [Vercel](https://vercel.com)에서 Import합니다
3. Environment Variables에 `ANTHROPIC_API_KEY`를 추가합니다
4. Deploy를 누르면 공개 URL이 생성됩니다

## 로컬 실행

```bash
git clone https://github.com/YOUR_USERNAME/cs-analyzer.git
cd cs-analyzer
npm install
echo "ANTHROPIC_API_KEY=your-key-here" > .env.local
npm run dev
```

http://localhost:3000 에서 접속

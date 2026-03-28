import Anthropic from "@anthropic-ai/sdk";
import { NextResponse } from "next/server";

const SYSTEM_PROMPT = `당신은 쿠팡 CS 상담 내역을 분석하는 전문가입니다.
사용자가 제공하는 상담 내역 텍스트를 읽고, 아래 5가지 항목에 대해 Y(해당) 또는 N(해당없음)으로 판단하세요.

분석 항목:
1. 이전 상담 OB실패: 이전 상담사가 고객에게 전화(아웃바운드)를 시도했으나 연결되지 않은 경우
2. 문자 발송 여부: 이전 상담에서 고객에게 안내 문자를 발송한 경우
3. 재인입 사유가 동일 문의인지: 이전 상담과 동일한 문의 사유로 다시 상담이 인입된 경우
4. 문자 미확인 재인입 여부: 문자를 발송했으나 고객이 확인하지 않고 다시 상담에 인입된 경우
5. 기타 특이사항: 위 항목 외에 특이할 만한 사항이 있는 경우

반드시 아래 JSON 형식으로만 응답하세요. 다른 텍스트 없이 JSON만 출력하세요:
{
  "results": [
    { "item": "이전 상담 OB실패", "value": "Y 또는 N", "reason": "판단 근거 한 줄 요약" },
    { "item": "문자 발송 여부", "value": "Y 또는 N", "reason": "판단 근거 한 줄 요약" },
    { "item": "재인입 사유가 동일 문의인지", "value": "Y 또는 N", "reason": "판단 근거 한 줄 요약" },
    { "item": "문자 미확인 재인입 여부", "value": "Y 또는 N", "reason": "판단 근거 한 줄 요약" },
    { "item": "기타 특이사항", "value": "Y 또는 N", "reason": "특이사항 내용 또는 없음" }
  ]
}`;

export async function POST(request) {
  const { text } = await request.json();

  if (!text || !text.trim()) {
    return NextResponse.json(
      { error: "상담 내역 텍스트를 입력해주세요." },
      { status: 400 }
    );
  }

  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) {
    return NextResponse.json(
      { error: "서버에 API Key가 설정되지 않았습니다." },
      { status: 500 }
    );
  }

  try {
    const client = new Anthropic({ apiKey });
    const message = await client.messages.create({
      model: "claude-sonnet-4-20250514",
      max_tokens: 1024,
      system: SYSTEM_PROMPT,
      messages: [
        { role: "user", content: `다음 CS 상담 내역을 분석해주세요:\n\n${text}` },
      ],
    });

    const content = message.content[0].text;
    const parsed = JSON.parse(content);
    return NextResponse.json(parsed);
  } catch (err) {
    console.error("Analysis error:", err);
    return NextResponse.json(
      { error: "분석 중 오류가 발생했습니다: " + err.message },
      { status: 500 }
    );
  }
}

import { ConceptCompare, DiffInline, DiffMark } from "@/entities/pattern/catalog/ConceptCompare";

export function LossAversionDemo() {
  return (
    <ConceptCompare
      tone="compare"
      left={{
        label: "이득으로 말하기",
        note: "받는 이득으로 말하면 부담 없이 읽혀요",
        content: (
          <DiffMark label="얻는 혜택 중심 표현">
            <p className="text-sm leading-relaxed font-semibold">
              오늘 <DiffInline>가입하면</DiffInline> 5,000원 쿠폰을 <DiffInline>받아요</DiffInline>
            </p>
          </DiffMark>
        ),
      }}
      right={{
        label: "손실로 말하기",
        note: "같은 쿠폰도 잃는다고 하면 더 크게 느껴져요. 압박하지 않게 쓰세요",
        content: (
          <DiffMark label="놓치는 손실 중심 표현">
            <p className="text-sm leading-relaxed font-semibold">
              오늘 <DiffInline>가입하지 않으면</DiffInline> 5,000원 쿠폰이{" "}
              <DiffInline>사라져요</DiffInline>
            </p>
          </DiffMark>
        ),
      }}
    />
  );
}

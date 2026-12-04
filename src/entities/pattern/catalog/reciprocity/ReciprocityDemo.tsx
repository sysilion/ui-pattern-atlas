import { useState } from "react";

import {
  ConceptCompare,
  DiffMark,
  ExampleCompareTabs,
  ServiceExampleFrame,
} from "@/entities/pattern/catalog/ConceptCompare";

const TILE = "rounded-md bg-white px-2 py-1.5 ring-1 ring-slate-200";

function ReciprocityServiceExample() {
  const [on, setOn] = useState(false);
  const [answer, setAnswer] = useState<string | null>(null);

  return (
    <ServiceExampleFrame
      service="듀오링고"
      labels={["가입부터", "레슨 먼저"]}
      on={on}
      onChange={(next) => {
        setOn(next);
        setAnswer(null);
      }}
      status={
        !on
          ? "아무것도 받기 전에 정보부터 달라고 해 망설여져요"
          : answer === "apple"
            ? "먼저 레슨을 받아 본 뒤라 프로필 만들기에 기꺼이 응해요"
            : answer === "banana"
              ? "아쉬워요, 다시 골라 보세요"
              : "가입 없이 바로 첫 문제를 풀어요"
      }
    >
      {!on ? (
        <div className="space-y-1.5">
          <p className="text-base font-bold text-slate-900">계정을 만들어 주세요</p>
          <p className={TILE}>이메일</p>
          <p className={TILE}>비밀번호</p>
          <p className="rounded-md bg-lime-600 py-1.5 text-center font-semibold text-white">
            가입하기
          </p>
        </div>
      ) : answer === "apple" ? (
        <div className="space-y-1.5">
          <p className="text-base font-bold text-slate-900">첫 레슨 완료!</p>
          <p className="text-[11px] text-slate-600">단어 5개를 익혔어요</p>
          <p className="rounded-md bg-lime-600 py-1.5 text-center font-semibold text-white">
            진도 저장하려면 프로필 만들기
          </p>
        </div>
      ) : (
        <div className="space-y-1.5">
          <p className="text-[11px] text-slate-500">첫 레슨</p>
          <p className="text-base font-bold text-slate-900">‘사과’는 영어로?</p>
          <div className="grid grid-cols-2 gap-1.5">
            {["apple", "banana"].map((word) => (
              <button
                key={word}
                type="button"
                onClick={() => setAnswer(word)}
                className="cursor-pointer rounded-md bg-white py-1.5 ring-1 ring-slate-300"
              >
                {word}
              </button>
            ))}
          </div>
        </div>
      )}
    </ServiceExampleFrame>
  );
}

function ReciprocityCompare() {
  return (
    <ConceptCompare
      tone="compare"
      left={{
        label: "먼저 요구",
        note: "받은 것이 없는데 가입부터 하라고 해서 떠나요",
        content: (
          <>
            <p className="text-sm font-bold">된장찌개 레시피</p>
            <DiffMark label="보기 전에 가입부터" className="mt-2.5">
              <p className="text-xs text-slate-700">가입하면 레시피를 볼 수 있어요</p>
              <button
                type="button"
                className="rounded-lg bg-blue-600 py-1.5 text-center text-xs font-semibold text-white mt-2 w-full"
              >
                가입하기
              </button>
            </DiffMark>
          </>
        ),
      }}
      right={{
        label: "먼저 주기",
        note: "레시피를 먼저 보여 주고 저장할 때 가입을 부탁해요",
        content: (
          <>
            <p className="text-sm font-bold">된장찌개 레시피</p>
            <p className="text-xs text-slate-500">재료 7가지 · 20분</p>
            <DiffMark label="먼저 보여 주고 나중에 부탁" className="mt-2.5">
              <p className="text-xs text-slate-700">마음에 들었다면 저장해 두세요</p>
              <button
                type="button"
                className="rounded-lg bg-blue-600 py-1.5 text-center text-xs font-semibold text-white mt-2 w-full"
              >
                가입하고 저장
              </button>
            </DiffMark>
          </>
        ),
      }}
    />
  );
}

export function ReciprocityDemo() {
  return (
    <ExampleCompareTabs
      name="reciprocity"
      serviceLabel="듀오링고 예시"
      serviceDemo={<ReciprocityServiceExample />}
      compareDemo={<ReciprocityCompare />}
    />
  );
}

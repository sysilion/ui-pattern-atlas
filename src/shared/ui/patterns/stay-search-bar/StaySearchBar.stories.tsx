import type { Meta, StoryObj } from "@storybook/react-vite";

import { StaySearchBar } from "@/shared/ui/patterns/stay-search-bar/StaySearchBar";

const meta = {
  title: "Patterns/Booking/Stay Search Bar",
  component: StaySearchBar,
  args: {
    segments: [
      { id: "place", label: "여행지", value: "", placeholder: "어디로 갈까요" },
      { id: "dates", label: "날짜", value: "", placeholder: "날짜 추가" },
      { id: "guests", label: "인원", value: "", placeholder: "인원 추가" },
    ],
    active: null,
    onActivate: () => {},
    onSearch: () => {},
    searchLabel: "검색",
  },
  decorators: [(Story) => <div className="w-[420px]">{Story()}</div>],
} satisfies Meta<typeof StaySearchBar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Empty: Story = {};
export const PlaceOpen: Story = {
  args: {
    active: "place",
    children: <p className="text-sm">성수, 망원, 북촌</p>,
  },
};
export const Filled: Story = {
  args: {
    segments: [
      { id: "place", label: "여행지", value: "성수", placeholder: "어디로 갈까요" },
      { id: "dates", label: "날짜", value: "12월 20일–22일", placeholder: "날짜 추가" },
      { id: "guests", label: "인원", value: "2명", placeholder: "인원 추가" },
    ],
  },
};

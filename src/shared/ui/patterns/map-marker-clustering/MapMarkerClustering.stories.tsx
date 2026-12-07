import type { Meta, StoryObj } from "@storybook/react-vite";
import { MapMarkerClustering } from "@/shared/ui/patterns/map-marker-clustering/MapMarkerClustering";
const meta = {
  title: "Patterns/Search/Map Marker Clustering",
  component: MapMarkerClustering,
  args: {
    label: "매장 지도",
    overviewLabel: "전체 지도",
    countLabel: (count, expanded) => (expanded ? "개별 매장 " : "매장 ") + count + "곳",
    places: [
      { id: "book", name: "서점", x: 100, y: 55 },
      { id: "cafe", name: "카페", x: 119, y: 61 },
      { id: "bakery", name: "빵집", x: 210, y: 95 },
    ],
  },
} satisfies Meta<typeof MapMarkerClustering>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Overview: Story = {};
export const Expanded: Story = { args: { initialExpanded: true } };
export const Empty: Story = { args: { places: [] } };

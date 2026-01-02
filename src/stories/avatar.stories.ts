import type { Meta, StoryObj } from "@storybook/react";
import Avatar from "./avatar";

const meta: Meta<typeof Avatar> = {
  title: "Components/Avatar",
  component: Avatar,
};

export default meta;
type Story = StoryObj<typeof Avatar>;

export const WithImage: Story = {
  args: {
    src: "https://i.pravatar.cc/150",
    size: 48,
  },
};

export const WithInitials: Story = {
  args: {
    name: "Tejashvar K R",
    size: 48,
  },
};

export const SquareAvatar: Story = {
  args: {
    name: "SK",
    size: 48,
    shape: "square",
  },
};

export const LargeAvatar: Story = {
  args: {
    name: "User",
    size: 80,
  },
};

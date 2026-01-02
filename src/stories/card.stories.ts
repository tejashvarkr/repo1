import type { Meta, StoryObj } from '@storybook/react';
import Card from './card';

const meta = {
  title: 'Example/Card',
  component: Card,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
} satisfies Meta<typeof Card>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    title: 'Card Title',
    content: 'This is a simple card component.',
  },
};

export const WithLongContent: Story = {
  args: {
    title: 'Long Content Card',
    content:
      'This card contains a longer description to show how text wraps inside the card component.',
  },
};

export const ShortContent: Story = {
  args: {
    title: 'Short',
    content: 'Minimal content.',
  },
};

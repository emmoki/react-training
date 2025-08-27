interface ListGroupProps {
  heading: string;
  items: string[];
  onSelectedItem?: (item: string, index: number) => void;
}

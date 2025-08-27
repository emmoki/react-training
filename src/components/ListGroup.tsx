import { useState } from "react";

function ListGroup({ heading, items, onSelectedItem }: ListGroupProps) {
  let [selectedItems, setSelectedItems] = useState(-1);

  if (items.length === 0) {
    return <p>No {heading} is found!</p>;
  }

  return (
    <>
      <ul className="list-group">
        {items.map((item, index) => (
          <li
            key={item}
            className={
              selectedItems === index
                ? "list-group-item active"
                : "list-group-item"
            }
            onClick={() => {
              setSelectedItems(index);
              onSelectedItem?.(item, index);
            }}
          >
            {item}
          </li>
        ))}
      </ul>
    </>
  );
}

export default ListGroup;

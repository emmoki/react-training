import ListGroup from "./components/ListGroup";
import Message from "./Message";
import { heading, cities } from "./data/DummyData";
import Alert from "./components/Alert";
import Button from "./components/Button";
import { useState } from "react";

function App() {
  const handleSelectedItem = (item: string, index: number) => {
    console.log("Item: ", item, "Index: ", index);
  };
  let [showAlert, setShowAlert] = useState(false);

  return (
    <div>
      <Message />
      <Alert visible={showAlert} onClose={() => setShowAlert(false)}>
        {showAlert && (
          <>
            <strong>Holy guacamole!</strong> You should check in on some of
            those fields below.
          </>
        )}
      </Alert>
      <ListGroup
        heading={heading}
        items={cities}
        onSelectedItem={handleSelectedItem}
      />
      <Button onClick={() => setShowAlert(true)} color={"danger"}>
        Confirm
      </Button>
    </div>
  );
}

export default App;

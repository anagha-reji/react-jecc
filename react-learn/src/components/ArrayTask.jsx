import { useState } from "react";
import { IoFastFood } from "react-icons/io5";

const reactionArray = [
  "🍕",
  "🍔",
  "🍟",
  "🌭",
  "🥪",
  "🌮",
  "🍛",
  "🍣",
  "🍙",
  "🍰",
  "🍫",
  "🍦",
  "🍝"
];

function ArrayTask() {
  const [count, setCount] = useState(0);

  const handleClick = () => {
    
      setCount(count + 1);
    
  };

  return (
     <div className="container">
      <h2>
        Likes: {count}{" "}
        {
          count < reactionArray.length
            ? reactionArray[count]
            : reactionArray[reactionArray.length - 1]
        }
      </h2>

      <IoFastFood
        size={60}
        onClick={handleClick}
        style={{ cursor: "pointer" }}
      />
    </div>
  );
}

export default ArrayTask;
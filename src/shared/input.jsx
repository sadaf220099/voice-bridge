import React, { useState } from "react";
import { Icon } from "@iconify/react";
import Button from "./button";

const Input = () => {
  const [query, setQuery] = useState("");

  const handleSearch = (e) => {
    e.preventDefault();
    alert("Searching for: " + query);
  };
  return (
    <form
      onSubmit={handleSearch}
      className="flex items-center rounded-lg shadow border  border-red-500 text-black p-3 w-full max-w-2xl h-auto mx-auto "
    >
      <input
        type="text"
        placeholder="info@gmail.com"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className="flex-grow outline-none px-3 text-red-500 bg-transparent placeholder:text-red-500"
      />
      <Button
        className="ml-2 w-[78px] h-[52px] btn-primary text-white font-medium flex items-center justify-center"
        icon="lets-icons:send-light" width="32" height="32" 
        type="submit"
      />
    </form>
  );
};

export default Input;
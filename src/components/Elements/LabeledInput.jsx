import React from "react";

function LabeledInput(props) {
  const { label, id, ...rest } = props;

  return (
    <>
      <label htmlFor={id} className="block text-sm mb-2 text-gray-03 font-bold">
        {label}
      </label>
      <input
        className="text-sm py-3 px-4 w-full rounded-md border border-gray-01 focus:outline-none focus:border-primary"
        id={id}
        {...rest}
      />
    </>
  );
}

export default LabeledInput;

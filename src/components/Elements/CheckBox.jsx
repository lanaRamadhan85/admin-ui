import React from "react";

function CheckBox(props) {
  const { label, id, ...rest } = props;

  return (
    <>
      <input
        type="checkbox"
        className="text-sm accent-primary w-4 h-4 rounded border-gray-01"
        id={id}
        {...rest}
      />
      <label
        htmlFor={id}
        className="text-sm text-gray-01 ml-2 font-medium"
      >
        {label}
      </label>
    </>
  );
}

export default CheckBox;

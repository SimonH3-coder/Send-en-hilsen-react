interface ButtonInterface {
  textvalue: string;
  buttonColor: string;
}

export function ButtonNameComponent({ textvalue, buttonColor }: ButtonInterface) {
  function handleClick() {
    alert("This is an button compenent alert!");
  }

  return (
    <button style={{ backgroundColor: buttonColor }} className={`py-2 border-2  my-2 font-bold`} onClick={handleClick}>
      {textvalue}
    </button>
  );
}

function outerFunction() {
  let message = "Hello, I am a closure example!";

  function innerFunction() {
    console.log(message);
  }

  return innerFunction;
}


let closureFunc = outerFunction();


closureFunc();

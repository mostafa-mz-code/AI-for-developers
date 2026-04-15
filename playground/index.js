import { get_encoding } from "tiktoken";

// get_encoding function takes an encoding name as an argument and returns the corresponding encoding object.
// encodings map token-id to tokens
// 904 -> hello

const encoding = get_encoding("cl100k_base");
const tokens = encoding.encode(
  "Hello world! This is the first test of tiktoken",
);

console.log(tokens);

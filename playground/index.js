import { get_encoding } from "tiktoken";

// get_encoding function takes an encoding name as an argument and returns the corresponding encoding object.
// encodings map token-id to tokens
// 904 -> hello

const encoding = get_encoding("cl100k_base");
const tokens = encoding.encode(
  "Hello world! This is the first test of tiktoken",
);

// this module can be used to count the number of tokens in a string, which is useful for estimating the cost of using a language model like GPT-3.5 or GPT-4, which charge based on the number of tokens processed.
console.log(tokens);

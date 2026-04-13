import { Command } from "commander";
import pkg from "../../package.json";

const program = new Command();

program
  .name("webco")
  .description("Modern way to build a website")
  .version(pkg.version);

export default program;

import { program } from "commander";
import build from "./commands/build";
import serve from "./commands/serve";

serve(program);
build(program);

program.parse();

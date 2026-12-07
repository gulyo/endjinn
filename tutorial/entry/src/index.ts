import "./style";
import { appInit } from "./logic";

const _engine = appInit();

//
// const module = engine.buckets.getSafe("main").modules.getSafe("test");
// module.observable.subscribe((data) => (document.title = (data as { title: string }).title));
// module.update({ title: "EnDjinn Tutorial!" });


import Button from "./components/Button/Button";
import Checkbox from "./components/Checkbox/Checkbox";
import Counter from "./components/Counter/Counter";
import TextInput from "./components/TextInput/TextInput";
import Todo from "./components/Todo/Todo";

export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">

      <Button mode='fill' title="ავტორიზაცია" className="zzz"/>
      <Counter/>
      <TextInput/>
      <Checkbox/>
      <Todo/>

    </div>
  );
}

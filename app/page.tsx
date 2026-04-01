import MainMenu , {miFuncion, otraFuncion} from "./components/MainMenu";
import Formulario from "./components/Formulario";


export default function Home() {
  return (
    <div className="flex flex-col flex-1 bg-zinc-50 font-sans dark:bg-black">
      <MainMenu/>
      <Formulario/>

    </div>

    
  );
}

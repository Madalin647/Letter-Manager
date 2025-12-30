import styles from "./page.module.css";
import Main from "../components/Main";
import {Lobster}  from "next/font/google";
import Advertisment from "../components/Advertisment";

  const lobster = Lobster({ subsets: ["latin"], weight: "400" });

export default function Home() {



  return (
      <Main className={styles.main}>

        <div className='description-block'>
        <h1 className={lobster.className + ' main-title'} >Welcome to Letter Manager</h1>
        <p className="description">Create, save and manage your letters or messages. Use our app to enhance your communication experience.</p>
        </div>

        <Advertisment />

      </Main>
  );
}

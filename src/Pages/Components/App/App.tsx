import AppProviders from "../../Context/Appprovider";
import Wapper from "../Wapper/Wapper";

export default function App() {
  return (
    <>
      <AppProviders>
        <Wapper />
      </AppProviders>
    </>
  );
}

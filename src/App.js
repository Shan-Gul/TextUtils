
import './App.css';
import Navbar from './componenets/Navbar';
import TextForms from './componenets/TextForms';


function App() {
  return (
    <>
    {/* <Navbar title="TextUtils" aboutText="About TextUtils"/> */}
    <Navbar title="TextUtils"/>

    <div className='container'>
    <TextForms heading="Enter the text to analyze below" />
    </div>
  </>
  );
}


export default App;

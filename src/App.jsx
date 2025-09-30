import { useState } from 'react';
import styles from './App.module.css';
import Buttonscontainer from './components/buttonscont';
import Display from './components/Display';

function App() {
  let [calVal, setCalVal] = useState('');
  const onButtonClick = (buttontext) => {
    if (buttontext === 'C') {
      setCalVal('');
    } else if (buttontext === '=') {
      const result = eval(calVal);
      setCalVal(result);
    } else {
      const newDisplayValue = calVal + buttontext;
      setCalVal(newDisplayValue);
    }
  };

  return (
    <div className={styles.calculator}>
      <Display displayValue={calVal}></Display>
      <Buttonscontainer onButtonClick={onButtonClick}></Buttonscontainer>
    </div>
  );
}

export default App;

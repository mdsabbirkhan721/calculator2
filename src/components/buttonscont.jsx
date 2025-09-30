import styles from './buttonscont.module.css';

const Buttonscontainer = ({ onButtonClick }) => {
  const buttonsNames = [
    'C',
    '1',
    '2',
    '+',
    '3',
    '4',
    '-',
    '5',
    '6',
    '*',
    '7',
    '8',
    '/',
    '=',
    '9',
    '0',
    '.',
  ];
  return (
    <div className={styles.buttonscontainer}>
      {buttonsNames.map((buttonName) => (
        <button
          className={styles.button}
          onClick={() => onButtonClick(buttonName)}
        >
          {buttonName}
        </button>
      ))}
    </div>
  );
};
export default Buttonscontainer;

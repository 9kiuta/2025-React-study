import './App.css';
import IntroducingCard from './components/IntroducingCard';

function App() {

  const title = {
    name: '김형민',
    subtitle: '초보 개발자 입니당'
  }
  return (
    <IntroducingCard title={title} age={25} hobbyList={['체스', '기타', '개발공부']} />
  );
}

export default App;

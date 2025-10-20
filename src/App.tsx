import './App.css'
import { useTranslation } from 'react-i18next';

function App() {
  const { t } = useTranslation()

  return (
    <>
      <h1>{t('welcome')}</h1>
      <div>{t('randomContent')}</div>
      <div>{t('newContent')}</div>
    </>
  )
}

export default App

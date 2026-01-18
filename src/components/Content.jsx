import '../CSS/main.css'
import Recommended from "./Recommended"
import Videos from './Videos'


const Content = () => {
  return (
    <div className="main">
        <Recommended></Recommended>
        <Videos></Videos>
    </div>
  )
}

export default Content;
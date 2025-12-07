import { InptProps } from "../../../../../../Types/Types";
import "./InptMP.css"

const InptMP = ({ onChange, myPost }: InptProps) => {
  return (
    <form className="writePost">
      <div className="fixedCont">
        <h2 className="writeH2"> Write Post</h2>
        <input name="myPost" type="text " className="myPost" value={myPost} onChange={onChange}></input>
      </div>
    </form>
  )
}
export default InptMP;
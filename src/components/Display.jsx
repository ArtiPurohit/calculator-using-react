import './Display.css'
function Display({history,value}){
    return(
        <div className="display">
        <div className="history">{history}</div>
        <div className="main-value">{value}</div> 
        </div>   
    )
}
export default Display
function Booking({event}){

const bookTicket=()=>{
alert("Ticket booked for "+event.name)
}

return(

<button onClick={bookTicket}>
Book Ticket
</button>

)

}

export default Booking;
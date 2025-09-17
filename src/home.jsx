function Home() {
    const Age = 18;
    const Read = 'He read in ten'
    return(
        
<div className="w-11/12 mx-auto ">
    <ul className="flex gap-2 justify-center">
        <li> Chip Member : Sharmin Akter</li>
        <li> Husband Name : Sabbir Rhaman. He is {Age} </li>
        <li> Baby : Ayan Mahmud. {Age} {Read}</li>
        <li>Village : Jessore, Bosundia, Guni</li>

    </ul>
</div>
    )
}

export default Home
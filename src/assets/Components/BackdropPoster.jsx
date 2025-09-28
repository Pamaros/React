function BackdropPoster({image}) {

    return(
        <img
            className="backdrop--poster"
            src={`https://image.tmdb.org/t/p/w500${image}`}
            alt=""
        />
    )
}

export default BackdropPoster
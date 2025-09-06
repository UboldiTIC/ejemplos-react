const Card = () => {
    const cardStyle = {
        color: "blue",
        fontSize: "2rem",
        textAlign: "center"
    };

    return (
        <>
            <div style={{ color: "blue", fontSize: "2rem", textAlign: "center" }}>
                Soy otra Card con estilos en línea!
            </div>
                  
            {/* Otra forma de hacerlo para que no quede tan largo es con variables: */}
            <div style={cardStyle}>
                Soy otra Card con estilos en línea, en varables!
            </div>
        </>
    )
}

export default Card;
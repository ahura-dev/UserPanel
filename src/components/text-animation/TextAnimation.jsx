import React, { useState, useEffect } from "react";

const TextAnimation = () => {
  const texts = [
    { text: '۲۰۰+ فروش در هفته گذشته', imgSrc:"https://dkstatics-public.digikala.com/digikala-static/54419b9303246cde131fcb5b251b86f2ab4aeb71_1716833765.svg"  },
    { text: '۱۰۰+ نفر به این کالا علاقه دارند' , imgSrc:"https://dkstatics-public.digikala.com/digikala-static/b0d6bb54a0077253781cdce04f9e16a34edc5299_1716833794.svg"  },

  ];

  const [visibleIndex, setVisibleIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setVisibleIndex((prev) => (prev + 1) % texts.length);
    }, 2000); // Change text every 2 seconds

    return () => clearInterval(interval); // Cleanup on unmount
  }, [texts.length]);

  return (
    <div style={{ textAlign: "right", fontSize: "0.8rem", marginTop:"1rem", color:"green" }}>
      {texts.map((item, index) => (
        <div
          key={index}
          style={{ display: index === visibleIndex ? "block" : "none" }}
        >
          <img  src={item.imgSrc}  alt={item.text} style={{
              width: "16px",
              height: "16px",
              transition: "opacity 0.5s",
              opacity: index === visibleIndex ? 1 : 0,
              marginLeft:"7px"
            }}
          />
          <span  style={{ opacity: index === visibleIndex ? 1 : 0,  transform: index === visibleIndex ? "scale(1)" : "scale(0.9)",
              transition: "opacity 0.5s, transform 0.5s",
              display: "inline-block",
         
            }}
          >
            {item.text}
          </span>
        </div>
      ))}
    </div>
  );
};

export default TextAnimation;

// '۲۰۰+ فروش در هفته گذشته',
// '۱۰۰+ نفر به این کالا علاقه دارند'

// <div style={{ textAlign: 'right', fontSize: '12px' }}>
//   {texts.map((item, index) => (

//     <span  key={index}  style={{  opacity: index === visibleIndex ? 1 : 0,  transition: 'opacity 0.5s',   display: index === visibleIndex ? 'inline' : 'none',  }}  >
//       {text}
//     </span>

//   ))}
// </div>

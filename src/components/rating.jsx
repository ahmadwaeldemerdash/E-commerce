export default function Rating({ rating,src }) {
  const stars = []
  const decimal = rating - Math.floor(rating)
  const dec = Number(decimal.toFixed(1))
    
  let starNum = 0
  let num = 0

  if (dec === 0.5) {
    stars.push(
      <svg
        width="10"
        height="17"
        viewBox="0 0 10 17"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        key="half"
      >
        <path
          d="M3.76418 16.9793L9.19822 13.9561V0.255066L6.57901 5.89498L0.405762 6.64316L4.96026 10.877L3.76418 16.9793Z"
          fill="#FFC633"
        />
      </svg>
    )
    starNum = Math.floor(rating)
    num = starNum + 0.5
  } else {
    starNum = Math.round(rating) 
  }

  for (let i = 0; i < starNum; i++) {
    stars.push(
      <span key={i}>
        <svg
          width="19"
          height="17"
          viewBox="0 0 19 17"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M9.24494 0L11.8641 5.63991L18.0374 6.38809L13.4829 10.6219L14.679 16.7243L9.24494 13.701L3.8109 16.7243L5.00697 10.6219L0.452479 6.38809L6.62573 5.63991L9.24494 0Z"
            fill="#FFC633"
          />
        </svg>
      </span>
    )
  }

  return (
    <div className="flex items-center gap-2 font-normal">
      <div className="flex">{stars.reverse()}</div>
      {src !== "products" ?  null : <div className="font-Satoshi">
        {num === 0 ? starNum.toFixed(1) : num}/
        <span className="text-gray-400">5</span>
      </div>}
    </div>
  )
}

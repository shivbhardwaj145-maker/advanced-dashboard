function Card(props) {
  return (
    <div className="bg-white p-6 rounded-xl shadow-md">

      <h2 className="text-gray-500">
        {props.title}
      </h2>

      <p className="text-4xl font-bold mt-3">
        {props.value}
      </p>

    </div>
  );
}

export default Card;
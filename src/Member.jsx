function Member({ member }) {
  return (
    <div className="member">
      <img src={member.image} alt={member.name} />
      <h3>{member.name}</h3>
      <p>{member.section}</p>
      <br />
      <a
        href={member.link}
        target="_blank"
        rel="noreferrer"
        className="link"
      >
        Link
      </a>
    </div>
  );
}

export default Member;

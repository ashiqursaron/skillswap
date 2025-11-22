import React from "react";
import { Link } from "react-router-dom";

export default function SkillCard({ skill }){
  return (
    <div className="card" data-aos="fade-up">
      <img src={skill.image} alt={skill.skillName} style={{width:"100%",height:160,objectFit:"cover"}}/>
      <div style={{padding:12}}>
        <h4>{skill.skillName}</h4>
        <div>Rating: {skill.rating} ⭐</div>
        <div>Price: ${skill.price}</div>
        <Link to={`/skill/${skill.skillId}`}><button>View Details</button></Link>
      </div>
    </div>
  );
}

import React from "react";
import "../styles/footer.css";
export default function Footer(){
  return (
    <footer style={{padding:20, textAlign:"center"}}>
      <div>Contact: hello@skillswap.com | Privacy | Terms</div>
      <div style={{marginTop:8}}>© {new Date().getFullYear()} SkillSwap</div>
    </footer>
  );
}

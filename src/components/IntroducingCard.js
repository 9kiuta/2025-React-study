import React, { useState } from 'react';
import './IntroducingCard.css';

function IntroducingCard({ title = { name: '', subtitle: '' }, age = 0, hobbyList = [] }) {

  const { name, subtitle } = title;


  const [foods, setFoods] = useState([]);

  const onEditFoods = () => {
    const newFoods = prompt("좋아하는 음식을 입력하세요 (쉼표로 구분 가능):");
    if (!newFoods) return;

    const foodArray = newFoods
      .split(",")
      .map((f) => f.trim())

    setFoods(foodArray);
  }

  return (
    <article className="intro-card">
      <header className="card-header">
        <div className="avatar">{name[0]}</div>
        <div className="title-wrap">
          <h2 className="name">{name}</h2>
          <p className="subtitle">{subtitle}</p>
        </div>
      </header>
      <div className="divider"></div>

      <section className="card-body">
        <div className="field">
          <span className="field-label">나이</span>
          <span className="pill">{age}</span>
        </div>

        <div className="field">
          <span className="field-label">취미</span>
          <ul className="list">
            {hobbyList.map(hobby => (
              <span className="chip">{hobby}</span>
            ))}
          </ul>
        </div>

        <div className="field">
          <span className="field-label">좋아하는 음식</span>
          <ul className="list" id="food-list">
            {foods.map(food => (
              <span className="chip">{food}</span>
            ))}
          </ul>
        </div>
      </section>

      <footer className="card-footer">
        <button className="btn" id="edit-food-btn" onClick={onEditFoods}>좋아하는 음식 수정하기</button>
      </footer>
    </article>
  )
}

export default IntroducingCard
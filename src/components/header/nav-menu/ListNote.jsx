import React from 'react'
import Notes from './Notes';

export default function ListNote() {
    const listsData = [
        { title: "موبابل", content: "اپل", model: "iphone 13 pro-max" },
        { title: "کالای دیجیتال", content: "لپ تاپ", model: "سونی" },
        { title: "خانه و آشپزخانه", content: "قابلمه و تابه", model: "کورک ماز" },
        { title: "خودرو", content: "لنت ترمز", model: "iphone 13 pro-max" },
      ];
    
      const lists = listsData.map((list) => (
        <Notes title={list.title} content={list.content} model={list.model} />
      ));
    
      return <ul className="list-item">{lists}</ul>;
}


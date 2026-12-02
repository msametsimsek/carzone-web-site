import type { Question } from '../../data/serviceGuides';
import './guidance.css';
export default function Faq({items,title='Karar vermeden önce.',id='sorular'}:{items:Question[];title?:string;id?:string}){
 return <section className="cz-faq" aria-labelledby={id+'-title'} id={id}><p className="cz-kicker">SIK SORULANLAR</p><h2 id={id+'-title'}>{title}</h2><div>{items.map(item=><details key={item.question}><summary>{item.question}<span aria-hidden="true">+</span></summary><p>{item.answer}</p></details>)}</div></section>;
}

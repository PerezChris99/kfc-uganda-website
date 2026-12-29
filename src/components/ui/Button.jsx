import {Link} from 'react-router-dom';
export default function Button({children,to,variant='primary',size='normal',type='button',onClick,disabled=false,...props}){
 const className=['button',variant==='secondary'?'button--secondary':'',variant==='light'?'button--light':'',size==='small'?'button--small':''].filter(Boolean).join(' ');
 if(to)return <Link className={className} to={to} {...props}>{children}</Link>;
 return <button className={className} type={type} onClick={onClick} disabled={disabled} {...props}>{children}</button>;
}
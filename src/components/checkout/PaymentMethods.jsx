const methods=[
 {id:'mtn',label:'MTN Mobile Money',mark:'MTN',detail:'Mobile money option — demo selection only.'},
 {id:'airtel',label:'Airtel Money',mark:'AIRTEL',detail:'Mobile money option — demo selection only.'},
 {id:'card',label:'Bank card',mark:'CARD',detail:'Card option — no card data is collected.'},
 {id:'cash',label:'Cash on pickup',mark:'CASH',detail:'Available for pickup in this demo.'}
];
export default function PaymentMethods({value,onChange,fulfilment}){
 return <fieldset className="payment-methods"><legend>Choose a payment method</legend><div className="grid-auto">{methods.filter(method=>fulfilment==='pickup'||method.id!=='cash').map(method=><button key={method.id} type="button" className="payment-option" aria-pressed={value===method.id} onClick={()=>onChange(method.id)}><span className="payment-mark">{method.mark}</span><span><strong>{method.label}</strong><small className="muted">{method.detail}</small></span></button>)}</div></fieldset>;
}
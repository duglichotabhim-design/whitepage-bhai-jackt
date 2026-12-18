function submitForm(e){
  e.preventDefault();
  const f=e.target, msg=document.getElementById('form-message');
  const product=f.elements.product.value || 'your selected product';
  msg.textContent='Thanks! Your enquiry for '+product+' has been received. Connect this form to your real email/CRM before publishing.';
  f.reset();
  return false;
}
const day = dayjs();
const datestring =  day.format("D MMM'YY");
const daystring = day.format('dddd');

document.querySelector('.js-date').innerHTML=`${datestring}<br><span>${daystring}</span>`;
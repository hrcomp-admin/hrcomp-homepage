/* COMPANY: static high-resolution images extracted from the manufacturer PDFs.
   No PDF.js, canvas, zoom buttons, or custom pinch handlers. */
(()=>{'use strict';
const makers={
  bailu:{title:"BAILU (EGRET GROUP) 회사소개",count:0},
  sanhua:{title:'SANHUA 회사소개',count:2},
  highly:{title:'HIGHLY 회사소개 · Sales Network',count:7}
};
const maker=new URLSearchParams(location.search).get('maker');
const entry=makers[maker];
const title=document.getElementById('maker-title');
const container=document.getElementById('company-pages');
if(!entry){title.textContent='제조사를 선택해 주세요.';return;}
title.textContent=entry.title;
document.title=entry.title+' | HR COMP';
if(maker==='sanhua'){container.insertAdjacentHTML('beforeend',"<article class=\"sanhua-profile\"><header class=\"sanhua-intro\"><div class=\"kicker\">REFRIGERATION &amp; AIR CONDITIONING COMPONENTS</div><h1>SANHUA</h1><p>냉동공조 제어부품 전문 글로벌 제조사</p><p>1984년 중국 저장성 신창에서 출발한 SANHUA는 냉동공조 및 가전용 제어부품과 시스템 솔루션을 개발·생산하는 기업입니다. 글로벌 장비 제조사와 협력하며 에너지 효율 향상과 친환경 기술 개발에 주력합니다.</p></header><div class=\"sanhua-facts\"><div><strong>1984</strong><span>사업 출발</span></div><div><strong>11</strong><span>주요 생산기지</span></div><div><strong>8</strong><span>기술센터</span></div></div><p class=\"sanhua-note\">생산기지 및 기술센터 수는 2024년 그룹 공식 발표 기준입니다.</p><h2>주요 제품 및 적용 분야</h2><div class=\"sanhua-grid\"><section><h3>냉매 유량 제어</h3><p>전자팽창밸브, 온도식 팽창밸브, 솔레노이드밸브, 사방밸브</p></section><section><h3>냉동공조 시스템 부품</h3><p>볼밸브, 체크밸브, 필터 드라이어, 수액기 및 어큐뮬레이터</p></section><section><h3>열교환 및 전자제어</h3><p>마이크로채널 열교환기, 전자식 컨트롤러</p></section><section><h3>적용 분야</h3><p>가정용·상업용 공조, 냉동냉장, 히트펌프 및 가전</p></section></div><h2>글로벌 경쟁력</h2><p>중국, 폴란드, 멕시코, 베트남, 태국 등에 생산거점을 운영하고 있으며, 한국을 포함한 주요 시장에 판매 네트워크를 구축하고 있습니다. 연구개발과 품질관리 체계를 바탕으로 고효율 제품을 개발합니다.</p><p>공식 회사소개에는 ISO 9001, ISO 14001 등 품질 및 환경경영 관련 인증이 소개되어 있습니다.</p><h2>공식 자료 및 제품 선정</h2><div class=\"sanhua-links\"><a href=\"https://www.sanhuaeurope.com/ko/about-us\" target=\"_blank\" rel=\"noopener noreferrer\">공식 회사소개 ↗</a><a href=\"https://www.sanhuaeurope.com/ko/about-us/r-and-d\" target=\"_blank\" rel=\"noopener noreferrer\">개발과 제조 ↗</a><a href=\"https://www.sanhuaselector.com/\" target=\"_blank\" rel=\"noopener noreferrer\">QuickFinder ↗</a></div><h2>제조사 원본 소개 자료</h2><p>기존 생산기지 및 QuickFinder 안내 자료를 함께 확인할 수 있습니다.</p><p class=\"sanhua-note\">출처: <a href=\"https://www.sanhuagroup.com/en/newslist_516.html\" target=\"_blank\" rel=\"noopener noreferrer\">SANHUA Group 글로벌 운영 발표</a>, <a href=\"https://www.sanhuagroup.com/en/cy.html\" target=\"_blank\" rel=\"noopener noreferrer\">그룹 사업소개</a>, <a href=\"https://www.sanhuaeurope.com/ko\" target=\"_blank\" rel=\"noopener noreferrer\">SANHUA 한국어 공식 홈페이지</a>. 공식 자료를 바탕으로 HR COMP가 요약했습니다.</p></article>");}
if(maker==='bailu'){container.insertAdjacentHTML('beforeend',"<article class=\"sanhua-profile\"><header class=\"sanhua-intro\"><div class=\"kicker\">PRESSURE SWITCHES &amp; HVAC COMPONENTS</div><h1>BAILU (EGRET GROUP)</h1><p>냉동공조용 압력스위치 및 압력제어 부품</p><p>BAILU는 냉동공조 부품과 산업용 접착테이프 등을 공급하는 제조사입니다. HR COMP는 냉동공조용 압력스위치를 중심으로 제품을 소개하고 공급합니다.</p></header><h2>주요 제품 및 적용 분야</h2><div class=\"sanhua-grid\"><section><h3>자동복귀형 압력스위치</h3><p>압력이 설정된 복귀 조건에 도달하면 자동으로 복귀하는 제품입니다.</p></section><section><h3>수동복귀형 압력스위치</h3><p>압력 이상에 따른 차단 후 수동 복귀가 필요한 용도에 적용됩니다.</p></section><section><h3>고압 및 저압 제어</h3><p>냉동공조 시스템의 고압·저압 보호 및 제어에 사용됩니다.</p></section><section><h3>적용 분야</h3><p>가정용·상업용·자동차용 공조 및 냉동설비 등</p></section></div><h2>제조사 공식 정보</h2><div class=\"sanhua-links\"><a href=\"https://www.egretmfg.com/\" target=\"_blank\" rel=\"noopener noreferrer\">제조사 영문 홈페이지 ↗</a><a href=\"https://www.egretmfg.com/products/ac-pressure-switch/\" target=\"_blank\" rel=\"noopener noreferrer\">압력스위치 제품소개 ↗</a><a href=\"../products/index.html?maker=BAILU\">HR COMP 제품소개 →</a></div><p class=\"sanhua-note\">출처: EGRET 영문 홈페이지 및 AC Pressure Switch 제품소개. HR COMP 취급 제품 중심으로 요약했습니다.</p></article>");}
for(let i=1;i<=entry.count;i++){
  const section=document.createElement('section');
  section.className='company-image-page';
  const img=document.createElement('img');
  img.src='../assets/img/company/'+maker+'-'+String(i).padStart(2,'0')+'.webp';
  img.alt=entry.title+' '+i+' / '+entry.count+'페이지';
  img.decoding='async';
  img.loading=i===1?'eager':'lazy';
  if(i===1)img.fetchPriority='high';
  img.width=2000;
  img.height=2830;
  section.appendChild(img);
  container.appendChild(section);
}
})();

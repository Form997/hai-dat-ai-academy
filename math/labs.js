/* Deterministic illustrations, not field measurements. The same models run in Node and the reader. */
(function () {
  "use strict";
  const examples = [
    {
      title:"PCA cho hai cảm biến", label:"Hệ số k của B = kA", range:[-4,4,0.5,2],
      predict:"Đổi dấu của k. Phương sai lớn nhất và hướng chính thay đổi thế nào?",
      run(k) {
        const lambda = 1+k*k;
        return {"Trị riêng lớn":lambda, "Trị riêng nhỏ":0, "σ₁":Math.sqrt(2*lambda),
          "Hướng chính, tọa độ A":1/Math.sqrt(lambda), "Tọa độ B":k/Math.sqrt(lambda)};
      }
    },
    {
      title:"Lan truyền ngược hai tầng",label:"Mục tiêu t",range:[0,10,0.25,4],
      predict:"Đặt t = 6. Vì sao cả hai đạo hàm đều bằng 0?",
      run(t) {
        const loss=(w,v)=>(2*w*v-t)**2/2, h=1e-5;
        const dw=(loss(1+h,3)-loss(1-h,3))/(2*h);
        const dv=(loss(1,3+h)-loss(1,3-h))/(2*h);
        return {"Mất mát":loss(1,3),"dL/dw":6*(6-t),"dL/dv":2*(6-t),
          "Sai phân theo w":dw,"Sai phân theo v":dv,
          "Sai lệch lớn nhất":Math.max(Math.abs(dw-6*(6-t)),Math.abs(dv-2*(6-t)))};
      }
    },
    {
      title:"Chuỗi Markov của thiết bị",label:"Số bước kể từ khi lỗi",range:[0,25,1,2],
      predict:"Tăng số bước. Xác suất lỗi tiến gần giá trị nào?",
      run(n) {
        let b=0,l=1;
        for(let i=0;i<n;i++) [b,l]=[0.8*b+0.3*l,0.2*b+0.7*l];
        return {"P(bình thường)":b,"P(lỗi)":l,"Khoảng cách đến P(lỗi) dừng":Math.abs(l-0.4)};
      }
    },
    {
      title:"Khoảng tin cậy cho sai số đo",label:"Độ lệch mẫu s (mm)",range:[0.1,5,0.1,1],
      predict:"Nếu độ lệch mẫu tăng gấp đôi thì độ rộng khoảng thay đổi ra sao?",
      run(s) {
        const margin=2.776*s/Math.sqrt(5);
        return {"Cận dưới (mm)":2-margin,"Cận trên (mm)":2+margin,"Độ rộng (mm)":2*margin};
      }
    },
    {
      title:"Tối ưu với hạn mức",label:"Giới hạn trên b",range:[0.25,5,0.25,1],
      predict:"Tăng b qua 3. Khi nào tăng hạn mức không cải thiện mục tiêu?",
      run(b) {
        const x=Math.min(3,b),lambda=2*(3-x),primal=(x-3)**2;
        const dual=lambda*(3-b)-lambda**2/4;
        return {"Nghiệm x*":x,"Nhân tử λ":lambda,"Giá trị gốc":primal,
          "Giá trị đối ngẫu":dual,"Khe đối ngẫu":primal-dual};
      }
    }
  ];
  if(typeof module !== "undefined") module.exports=examples;
  if(typeof document === "undefined")return;
  const element=(tag,text)=>{
    const node=document.createElement(tag);
    if(text!==undefined)node.textContent=text;
    return node;
  };
  window.mountMathLab = (index, host)=>{
    const lab=examples[index];
    const panel=element("section");
    panel.className="math-lab";
    const slider=element("input");
    slider.type="range";
    const [min,max,step,initial]=lab.range;
    Object.assign(slider,{min,max,step,value:initial,id:"lab-value"});
    const label=element("label");
    label.htmlFor=slider.id;
    const result=element("dl");
    result.setAttribute("aria-live","polite");
    const reset=element("button","Về ví dụ gốc");
    reset.type="button";
    function update(){
      const value=slider.valueAsNumber;
      label.textContent=lab.label+" = "+value.toLocaleString("vi-VN");
      result.replaceChildren();
      for(const [name,n] of Object.entries(lab.run(value))){
        result.append(element("dt",name),element("dd",n!==0&&Math.abs(n)<1e-6?n.toExponential(2):
          n.toLocaleString("vi-VN",{maximumFractionDigits:7})));
      }
    }
    slider.oninput=update;
    reset.onclick=()=>{slider.value=initial;update();};
    panel.append(element("small","THỰC HÀNH · DỮ LIỆU GIẢ LẬP"),element("h2",lab.title),
      element("p",lab.predict),label,slider,result,reset);
    update();
    host.append(panel);
  };
})();

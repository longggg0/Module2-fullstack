import React from "react";

export default function CourseCard() {

    const title = "React Course 2025";
    const subTitle = "Learn from the best instructor";
    const courseImg =
        "https://www.shutterstock.com/image-vector/woman-studying-female-student-person-600nw-2436047769.jpg";
    return (
        <div>
            <div className="card col-3" >
                <img src={courseImg} className="card-img-top w-100 " alt="..." />
                <div className="card-body">
                    <h5 className="card-title">{title}</h5>
                    <p className="card-text">
                        {subTitle}
                    </p>
                    <p>90$</p>
                    <a href="#" class="btn btn-primary">
                        Learn now
                    </a>
                </div>
            </div>
        </div>
    );
}

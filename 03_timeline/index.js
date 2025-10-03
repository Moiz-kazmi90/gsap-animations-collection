var t1=gsap.timeline()

t1.to("#box",{
    x:800,
    rotate:360,
    duration:1,
    delay:1,
    repeat:-1,
    yoyo:true
})

t1.to("#box1",{
    x:800,
    rotate:360,
    duration:1,
    repeat:-1,
    yoyo:true,
    borderRadius:"50%"
})